import { LightningElement } from 'lwc';

export default class EmployeeDirectory extends LightningElement {

    employees = [
        { id: 1, name: 'John Doe', role: 'UI Developer', email: 'john@example.com' },
        { id: 2, name: 'Priya Sharma', role: 'Backend Engineer', email: 'priya@example.com' },
        { id: 3, name: 'Arun Kumar', role: 'QA Analyst', email: 'arun@example.com' }
    ];

}
