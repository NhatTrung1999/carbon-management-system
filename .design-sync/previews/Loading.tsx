import { Loading } from 'carbon-management-ui';

// Loading covers the screen; the box gives the card a height to cover.
export const FullScreen = () => (
  <div style={{ height: 400 }}>
    <Loading />
  </div>
);
