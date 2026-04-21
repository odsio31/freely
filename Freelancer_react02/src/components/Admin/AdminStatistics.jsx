import { Users, Briefcase, TrendingUp } from 'lucide-react';
import { useScopedLanguage } from '../../contexts/LanguageContext';

const ADMIN_STATISTICS_I18N = {
  en: {
    noStatistics: 'No statistics available yet',
    noStatisticsDesc: 'Publish projects and activity events to generate growth curves.',
    analytics: 'Analytics',
    clientGrowth: 'Client and User Growth',
    trendDesc: 'Cumulative trend over the last 6 months',
    totalFreelancers: 'Total Freelancers',
    totalClients: 'Total Clients',
    growth: 'Growth',
    freelancersSuffix: 'freelancers',
    chartAria: 'Freelancers and clients growth chart',
    freelancers: 'Freelancers',
    clients: 'Clients',
  },
  fr: {
    noStatistics: 'Aucune statistique disponible pour le moment',
    noStatisticsDesc: 'Publiez des projets et des activites pour generer les courbes de croissance.',
    analytics: 'Analytique',
    clientGrowth: 'Croissance des clients et utilisateurs',
    trendDesc: 'Tendance cumulative sur les 6 derniers mois',
    totalFreelancers: 'Freelances totaux',
    totalClients: 'Clients totaux',
    growth: 'Croissance',
    freelancersSuffix: 'freelances',
    chartAria: 'Graphique de croissance des freelances et des clients',
    freelancers: 'Freelances',
    clients: 'Clients',
  },
  ar: {
    noStatistics: 'لا توجد احصاءات متاحة حاليا',
    noStatisticsDesc: 'انشر المشاريع والانشطة لتوليد منحنيات النمو.',
    analytics: 'التحليلات',
    clientGrowth: 'نمو العملاء والمستخدمين',
    trendDesc: 'اتجاه تراكمي خلال اخر 6 اشهر',
    totalFreelancers: 'اجمالي المستقلين',
    totalClients: 'اجمالي العملاء',
    growth: 'النمو',
    freelancersSuffix: 'مستقلا',
    chartAria: 'مخطط نمو المستقلين والعملاء',
    freelancers: 'المستقلون',
    clients: 'العملاء',
  },
};

function buildSmoothPath(points) {
  if (!points.length) {
    return '';
  }

  if (points.length === 1) {
    const [point] = points;
    return `M ${point.x} ${point.y}`;
  }

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const current = points[index];
    const controlX = (previous.x + current.x) / 2;

    path += ` C ${controlX} ${previous.y}, ${controlX} ${current.y}, ${current.x} ${current.y}`;
  }

  return path;
}

function buildAreaPath(points, chartHeight, baseline) {
  if (!points.length) {
    return '';
  }

  const linePath = buildSmoothPath(points);
  const first = points[0];
  const last = points[points.length - 1];

  return `${linePath} L ${last.x} ${chartHeight - baseline} L ${first.x} ${chartHeight - baseline} Z`;
}

function ChartSkeleton() {
  return (
    <div className="dashboard-panel p-6 admin-statistics-panel">
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="dashboard-skeleton h-16 w-44" />
        <div className="dashboard-skeleton h-16 w-44" />
      </div>
      <div className="dashboard-skeleton h-72 w-full" />
    </div>
  );
}

export function AdminStatistics({ data, isLoading = false }) {
  const { language } = useScopedLanguage('admin');
  const tr = (key) => ADMIN_STATISTICS_I18N[language]?.[key] || ADMIN_STATISTICS_I18N.en[key] || key;
  if (isLoading) {
    return <ChartSkeleton />;
  }

  const timeline = Array.isArray(data?.timeline) ? data.timeline : [];

  if (!timeline.length) {
    return (
      <div className="dashboard-panel p-8 admin-statistics-panel">
        <div className="dashboard-empty p-8 text-center">
          <p className="text-base font-semibold text-slate-700">{tr('noStatistics')}</p>
          <p className="text-sm text-slate-500 mt-2">{tr('noStatisticsDesc')}</p>
        </div>
      </div>
    );
  }

  const chartWidth = 760;
  const chartHeight = 320;
  const padding = { top: 24, right: 36, bottom: 54, left: 56 };
  const plotWidth = chartWidth - padding.left - padding.right;
  const plotHeight = chartHeight - padding.top - padding.bottom;

  const maxValue = Math.max(
    1,
    ...timeline.map((item) => Math.max(Number(item.clients) || 0, Number(item.users) || 0)),
  );

  const pointsForKey = (key) =>
    timeline.map((item, index) => {
      const value = Number(item[key]) || 0;
      const ratio = value / maxValue;
      const x = padding.left + (timeline.length === 1 ? plotWidth / 2 : (index / (timeline.length - 1)) * plotWidth);
      const y = padding.top + (1 - ratio) * plotHeight;
      return { x, y, value, label: item.label };
    });

  const freelancerPoints = pointsForKey('freelancers');
  const clientPoints = pointsForKey('clients');

  const freelancerPath = buildSmoothPath(freelancerPoints);
  const clientPath = buildSmoothPath(clientPoints);
  const freelancerAreaPath = buildAreaPath(freelancerPoints, chartHeight, padding.bottom);

  const growthValue = timeline.length > 1
    ? (timeline[timeline.length - 1].freelancers || 0) - (timeline[0].freelancers || 0)
    : timeline[0]?.freelancers || 0;

  return (
    <div className="dashboard-panel p-6 admin-statistics-panel">
      <div className="flex flex-col xl:flex-row xl:items-start xl:justify-between gap-4 mb-6">
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-slate-500 mb-2">{tr('analytics')}</p>
          <h2 className="text-2xl font-bold text-slate-900">{tr('clientGrowth')}</h2>
          <p className="text-sm text-slate-600 mt-2">{tr('trendDesc')}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="admin-stat-pill">
            <Users className="w-4 h-4 text-cyan-700" />
            <div>
              <p className="text-[11px] uppercase tracking-wide text-slate-500">{tr('totalFreelancers')}</p>
              <p className="text-sm font-semibold text-slate-900">{(data?.currentFreelancers || 0).toLocaleString()}</p>
            </div>
          </div>
          <div className="admin-stat-pill">
            <Briefcase className="w-4 h-4 text-blue-700" />
            <div>
              <p className="text-[11px] uppercase tracking-wide text-slate-500">{tr('totalClients')}</p>
              <p className="text-sm font-semibold text-slate-900">{(data?.currentClients || 0).toLocaleString()}</p>
            </div>
          </div>
          <div className="admin-stat-pill">
            <TrendingUp className="w-4 h-4 text-emerald-700" />
            <div>
              <p className="text-[11px] uppercase tracking-wide text-slate-500">{tr('growth')}</p>
              <p className="text-sm font-semibold text-slate-900">
                {growthValue >= 0 ? '+' : ''}
                {growthValue.toLocaleString()} {tr('freelancersSuffix')}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="admin-statistics-chart-wrap">
        <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full h-auto" role="img" aria-label={tr('chartAria')}>
          <defs>
            <linearGradient id="adminUsersArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          {[0, 1, 2, 3, 4].map((step) => {
            const ratio = step / 4;
            const y = padding.top + ratio * plotHeight;
            const value = Math.round((1 - ratio) * maxValue);
            return (
              <g key={`grid-${step}`}>
                <line x1={padding.left} y1={y} x2={chartWidth - padding.right} y2={y} stroke="rgba(100,116,139,0.2)" strokeWidth="1" />
                <text x={padding.left - 12} y={y + 4} textAnchor="end" className="admin-stat-axis-text">{value}</text>
              </g>
            );
          })}

          {timeline.map((item, index) => {
            const x = padding.left + (timeline.length === 1 ? plotWidth / 2 : (index / (timeline.length - 1)) * plotWidth);
            return (
              <text key={item.label} x={x} y={chartHeight - 20} textAnchor="middle" className="admin-stat-axis-text">
                {item.label}
              </text>
            );
          })}

          <path d={freelancerAreaPath} fill="url(#adminUsersArea)" />
          <path d={freelancerPath} fill="none" stroke="#0ea5e9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d={clientPath} fill="none" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

          {freelancerPoints.map((point) => (
            <circle key={`freelancers-${point.label}`} cx={point.x} cy={point.y} r="4.5" fill="#0ea5e9" stroke="#ffffff" strokeWidth="2" />
          ))}
          {clientPoints.map((point) => (
            <circle key={`clients-${point.label}`} cx={point.x} cy={point.y} r="4" fill="#1d4ed8" stroke="#ffffff" strokeWidth="2" />
          ))}
        </svg>

        <div className="admin-stat-legend">
          <div className="admin-stat-legend-item">
            <span className="admin-stat-legend-line users" />
            <span>{tr('freelancers')}</span>
          </div>
          <div className="admin-stat-legend-item">
            <span className="admin-stat-legend-line clients" />
            <span>{tr('clients')}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
