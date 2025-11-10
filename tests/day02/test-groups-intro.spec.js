import {test} from '@playwright/test';

test.describe('Group Test Suite', () => { 

    test.beforeAll(async () => {
        console.log("Running before all tests in the group");
    });
    test.afterAll(async () => {
        console.log("Running after all tests in the group");
    });

    test.beforeEach(async () => {
        console.log("Running before each test in the group");
    });
    test.afterEach(async ()=> {
        console.log("Running after each test in the group");
    });

    test('Group Test Case 1', async () => {
        console.log("Executing Group Test Case 1");
    });  

    test('Group Test Case 2', async () => {
        console.log("Executing Group Test Case 2");
    });  

    test('Group Test Case 3', async () => {
        console.log("Executing Group Test Case 3");
    });

});