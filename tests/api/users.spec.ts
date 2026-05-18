import dotenv from 'dotenv';
dotenv.config();

import { test, expect } from '@playwright/test';

test('Validate Users API', async ({ request }) => {

    //console.log('API KEY:',
     //   process.env.REQRES_API_KEY);

    const response = await request.get(
        'https://reqres.in/api/users?page=2',
        {
                headers: {
                    'x-api-key': process.env.REQRES_API_KEY || ''
                }
            }
    );
    console.log('Status Code:', response.status());

    console.log('Response Body:',
        await response.text());

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.data.length).toBeGreaterThan(0);
});