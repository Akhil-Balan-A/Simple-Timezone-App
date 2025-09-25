async function fetchData() {
    try {
        const latitude = parseFloat(document.getElementById("latitude").value);
        const longitude = parseFloat(document.getElementById("longitude").value);

        // Check if latitude and longitude are valid numbers
        if (isNaN(latitude) || isNaN(longitude)) {
            throw new Error('Invalid latitude or longitude');
        }

        // Fetch data from the server-side endpoint
        const response = await fetch(`/api/timezone?latitude=${latitude}&longitude=${longitude}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        
        // Check the status in the API response
        if (data.status !== 'OK') {
            throw new Error(`API response error: ${data.message}`);
        }

        const timeZone = data.formatted;
        const divElement = document.getElementById("time");
        divElement.innerText = timeZone;

    } catch (error) {
        console.error('Error:', error);
        const divElement = document.getElementById("time");
        divElement.innerText = `Error: ${error.message}`;
    }
}
