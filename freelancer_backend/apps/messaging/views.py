from django.db.models import Q, Max
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from apps.users.models import User
from .models import Message
from .serializers import MessageSerializer, ConversationSerializer
from apps.notifications.utils import create_notification


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def conversations_list(request):
    """Returns one entry per conversation partner, with last message & unread count."""
    me = request.user
    # Get distinct conversation partners
    partner_ids = (
        Message.objects.filter(Q(sender=me) | Q(receiver=me))
        .values_list("sender", "receiver")
    )
    seen = set()
    for s, r in partner_ids:
        pid = r if s == me.id else s
        seen.add(pid)
    seen.discard(me.id)

    conversations = []
    for pid in seen:
        try:
            partner = User.objects.get(pk=pid)
        except User.DoesNotExist:
            continue
        msgs = Message.objects.filter(
            Q(sender=me, receiver=partner) | Q(sender=partner, receiver=me)
        ).order_by("-created_at")
        last = msgs.first()
        unread = msgs.filter(receiver=me, is_read=False).count()
        conversations.append({
            "user": partner,
            "last_message": last.content if last else "",
            "last_message_at": last.created_at if last else None,
            "unread_count": unread,
        })

    conversations.sort(key=lambda x: x["last_message_at"] or "", reverse=True)
    serializer = ConversationSerializer(conversations, many=True, context={"request": request})
    return Response(serializer.data)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def send_message(request):
    serializer = MessageSerializer(data=request.data, context={"request": request})
    if serializer.is_valid():
        msg = serializer.save()
        create_notification(
            user=msg.receiver,
            type="new_message",
            title=f"New message from {request.user.full_name}",
            message=msg.content[:100],
            extra={"sender_id": request.user.id},
        )
        return Response(MessageSerializer(msg, context={"request": request}).data, status=201)
    return Response(serializer.errors, status=400)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def conversation_with_user(request, user_id):
    try:
        partner = User.objects.get(pk=user_id)
    except User.DoesNotExist:
        return Response({"detail": "User not found."}, status=404)

    me = request.user
    messages = Message.objects.filter(
        Q(sender=me, receiver=partner) | Q(sender=partner, receiver=me)
    ).select_related("sender", "receiver")

    # Auto-mark as read
    messages.filter(receiver=me, is_read=False).update(is_read=True)

    return Response(MessageSerializer(messages, many=True, context={"request": request}).data)


@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def mark_message_read(request, pk):
    try:
        msg = Message.objects.get(pk=pk, receiver=request.user)
    except Message.DoesNotExist:
        return Response({"detail": "Not found."}, status=404)
    msg.is_read = True
    msg.save()
    return Response(MessageSerializer(msg, context={"request": request}).data)
