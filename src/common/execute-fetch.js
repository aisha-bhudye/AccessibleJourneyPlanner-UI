import { API_URL } from "../constants";

export default class FetchExecution {

  static async runFetch(fetchMethod, path, rawBody) {

    const request = {
      method: fetchMethod,
      headers: {
        'Accept': 'application/json'
      },
      redirect: "follow"
    };

    if (fetchMethod === 'POST' || fetchMethod === 'PATCH' || fetchMethod === 'PUT') {
      request.body = rawBody;
      request.headers['Content-Type'] = 'application/json';
    }
    let endpoint = `${API_URL.BASE}/${path}`;
    return fetch(endpoint, request)
      .then(response => {
        if (!response.ok) {
          //ResourceGuru APIs return a 404 if they do not like the payload and do not provide any additional information in response
          console.log(`Response NOT OK: ${JSON.stringify(response)}`);
          throw new Error("HTTP code " + response.status);
        }
        return response;
      })
      .then((response) => response.json()) //We hope to return the JSON response
      .then((jsonResponse) => {
        return jsonResponse
      })
      .catch((error) => {
        console.log(`Endpoint invoked was ${endpoint} with ${fetchMethod}`);
        console.log(error);
      });

  }

}