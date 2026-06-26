import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import LineChart from '../components/Chart';
import axios from 'axios';

const Stocks = () => {
  const [chartData, setChartData] = useState({});
  const [summary, setSummary] = useState(null);
  const [flag, setFlag] = useState(false);
  const { state } = useLocation();
  const apiKey = process.env.REACT_APP_API_KEY;

  useEffect(() => {
    const fetchTrend = async () => {
      try {
        const options = {
          method: 'GET',
          url: `https://yfapi.net/v8/finance/chart/${state}?range=1mo&interval=1d`,
          headers: {
            'x-api-key': apiKey
          }
        };

        const response = await axios.request(options);
        setChartData({
          labels: response.data.chart.result[0].timestamp.map((elem) => new Date(elem * 1000).toLocaleDateString("en-US")),
          datasets: [{
            label: 'Changes Reflected Daily',
            data: response.data.chart.result[0].indicators.quote[0].close,
            borderColor: [
              'rgba(255, 99, 132, 1)',
              'rgba(54, 162, 235, 1)',
              'rgba(255, 206, 86, 1)',
              'rgba(75, 192, 192, 1)',
              'rgba(153, 102, 255, 1)',
              'rgba(255, 159, 64, 1)',
            ],
            borderWidth: 5
          }],
        });
        setSummary(response.data.chart.result[0].meta);
        setFlag(response.data.chart.result[0]);
      } catch (error) {
        console.error(error);
      }
    }

    fetchTrend();
  }, [apiKey, state]);

  return (
    <>
      {flag ? (
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-12">
              <div className="card rounded shadow-lg d-flex justify-content-between">
                <h2 className="summary-span">{summary.symbol} (${summary.regularMarketPrice})</h2>
              </div>
            </div>
          </div>
          <hr />
          <div className="row">
            <div className="col-md-12">
              <div className="row text-center wrapper">
                <h3 className="summary-span">Exchange Name</h3>
                <div className="stock-readings">
                  <h6 className="summary-span">Exchange Name :</h6>
                  <span style={{color: "black"}}>{summary.exchangeName}</span>
                </div>
              </div>
            </div>
          </div>
          <hr />
          <div className="row text-center wrapper">
            <h3 className="summary-span">Instrument Type</h3>
            <div className="stock-readings">
              <h6 className="summary-span">Instrument Type :</h6>
              <span style={{color: "black"}}>{summary.instrumentType}</span>
            </div>
          </div>
          <hr />
          <div className="row text-center wrapper">
            <h3 className="summary-span">Previous Close Price</h3>
            <div className="stock-readings">
              <h6 className="summary-span">Previous Close Price :</h6>
              <span style={{color: "black"}}>${summary.regularMarketPrice}</span>
            </div>
          </div>
          <hr />
          <div className="row text-center wrapper">
            <h3 className="summary-span">Current Price</h3>
            <div className="stock-readings">
              <h6 className="summary-span">Current Price :</h6>
              <span style={{color: "black"}}>${summary.regularMarketPrice}</span>
            </div>
          </div>
          <hr />
          <div className="row text-center wrapper">
            <div className="stock-column-chart">
              <LineChart chartData={chartData} />
            </div>
          </div>
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </>
  );
}

export default Stocks;