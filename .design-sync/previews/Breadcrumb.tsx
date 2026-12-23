import { Breadcrumb } from 'carbon-management-ui';

export const TwoLevels = () => (
  <Breadcrumb
    items={[
      { name: 'Carbon Management Website', status_route: true, route: '/' },
      { name: 'CAT 5', status_route: false, route: '#' },
    ]}
  />
);

export const ThreeLevels = () => (
  <Breadcrumb
    items={[
      { name: 'Carbon Management Website', status_route: true, route: '/' },
      { name: 'System Settings', status_route: true, route: '/system-settings' },
      { name: 'Factory Information', status_route: false, route: '#' },
    ]}
  />
);

export const PageHeader = () => (
  <div className="flex flex-col gap-1">
    <Breadcrumb
      items={[
        { name: 'Carbon Management Website', status_route: true, route: '/' },
        { name: 'CAT 7', status_route: false, route: '#' },
      ]}
    />
    <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-400/70">
      CAT 7
    </p>
    <h1 className="text-2xl font-bold leading-tight text-white/90 sm:text-3xl">
      Employee Commuting
    </h1>
  </div>
);
