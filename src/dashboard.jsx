import "./dashboard.css";

export default function Dashboard() {
  return (
    <div className="dashboard">

      {/* TOP SALES */}
      <h3>Top Sales Representative</h3>

      <div className="list">
        {[
          { name: "Nicholas Patrick", money: "$2540.58", prod: 150, prem: 105, level: "Gold" },
          { name: "Cordell Edwards", money: "$1567.80", prod: 95, prem: 60, level: "Silver" },
          { name: "Derrick Spencer", money: "$1640.26", prod: 120, prem: 75, level: "Silver" },
          { name: "Larissa Burton", money: "$2340.58", prod: 120, prem: 99, level: "Gold" }
        ].map((item, i) => (
          <div className="card" key={i}>
            <div className="user">
              <img src="https://i.pravatar.cc/40" alt="" />
              <span>{item.name}</span>
            </div>

            <b>{item.money}</b>
            <span>{item.prod} Products</span>
            <span>{item.prem} Premium</span>
            <span className={item.level}>{item.level}</span>
          </div>
        ))}
      </div>

      {/* STATS */}
      <div className="stats">
        <div className="box">
          <p>Product sold</p>
          <h2>25.1k</h2>
        </div>

        <div className="box">
          <p>Total Profit</p>
          <h2>$2,435k</h2>
        </div>

        <div className="box">
          <p>Total No. of Claim</p>
          <h2>3.5M</h2>
        </div>

        <div className="box">
          <p>New Customer</p>
          <h2>43.5k</h2>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="bottom">
        <div className="chart">
          <h3>Claims Over the Years</h3>
          <div className="fake-chart">Chart Here</div>
        </div>

        <div className="target">
          <h3>Sales team target</h3>
          <h1>82%</h1>
          <p>Achieved</p>
          <h2>1.4k</h2>
          <p>No. of Bills</p>
        </div>
      </div>

    </div>
  );
}