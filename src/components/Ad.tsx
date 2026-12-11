import { ReactElement } from "react";

function Ad() {
  const ads: ReactElement[] = [];

  for (let index = 0; index < 7; index++) {
    ads.push(
      <div key={index}>
        <h3 style={{ color: "pink" }}>windField</h3>
        <p>windField: An open marketplace network centered on resources</p>
      </div>,
    );
  }

  return <div className="ad">{ads}</div>;
}
export default Ad;
