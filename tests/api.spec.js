const{test,expect} = require('@playwright/test');

//Get request
test('API test', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users/2');
    const data = await response.json();
    expect(data.data.id).toBe(2);
    expect(data.data.email).toBe('janet.weaver@reqres.in');
    
    expect(response.ok()).toBeTruthy();
        expect(response.status()).toBe(200);
        console.log(JSON.stringify(data, null, 2));

//next post request



});

