import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Slider = () => {
  const [data, setData] = useState(null);
  const apiKey = process.env.REACT_APP_API_KEY;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const options = {
          method: 'GET',
          url: 'https://yfapi.net/v6/finance/quote/marketSummary',
          headers: {
            'x-api-key': apiKey
          }
        };

        const response = await axios.request(options);
        setData(response.data.marketSummaryResponse.result);
      } catch (error) {
        console.error(error);
      }
    }

    fetchData();
  }, [apiKey]);

  return (
    <>
      {
        data ? (
          <div className="slider">
            <div>
              {
                data.map((item, index) => (
                  <span className="slider-market-raw" key={index}>
                    <span className="slider-name">{item.shortName}</span>
                    {" "}
                    ({item.regularMarketPrice.fmt})
                    <span style={{ color: item.regularMarketChange.raw > 0 ? "green" : "red" }}>
                      {" "} + ({item.regularMarketChangePercent.fmt})
                    </span>
                  </span>
                ))
              }
            </div>
          </div>
        ) : (
          <div>Loading...</div>
        )
      }
    </>
  )
}

export default Slider;