document.addEventListener('DOMContentLoaded', () => {
    const getRequestBtn = document.getElementById('getRequest');
    const getResponseDiv = document.getElementById('getResponse');
    const putForm = document.getElementById('putForm');
    const putTitleInput = document.getElementById('putReqTitle');
    const putReqBody = document.getElementById('putReqBody');
    const putResponseDiv = document.getElementById('putResponse');

    const apiUrl = 'https://jsonplaceholder.typicode.com/posts/1';

    // GET Request
    getRequestBtn.addEventListener('click', () => {
        fetch(apiUrl)
            .then(response => response.json())
            .then(data => {
                getResponseDiv.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
            })
            .catch(error => {
                getResponseDiv.innerHTML = `Error: ${error}`;
            });
    });

  // I parse the JSON with JSON.stringify to format it nicely.
  // Then you you can see the response in the div with id getResponse.
  // PUT Request
    putForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newTitle = putTitleInput.value;
        const body = putReqBody.value; 

        fetch(apiUrl, {
            method: 'PUT',
            body: JSON.stringify({
                id: 1,
                title: newTitle,
                body: body,
                userId: 1
            }),
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
        })
            .then(response => response.json())
            .then(data => {
                putResponseDiv.innerHTML = `<pre>${JSON.stringify(data, null, 2)}</pre>`;
            })
            .catch(error => {
                putResponseDiv.innerHTML = `Error: ${error}`;
            });
    });
});
