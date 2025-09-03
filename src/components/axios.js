import React, { useEffect, useState } from 'react';
import axios from 'axios';

const YourComponent = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Make a GET request to fetch data
    axios.get('http://your-backend-url/api/data')
      .then(response => {
        // Handle successful response
        setData(response.data);
      })
      .catch(error => {
        // Handle error
        console.error('Error fetching data:', error);
      });
  }, []);

  return (
    <div>
      {/* Use 'data' in your component */}
      {data && (
        <p>{data}</p>
      )}
    </div>
  );
};

export default YourComponent;
