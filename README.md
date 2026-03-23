# Welcome to your CDK TypeScript project

This is aws cdk project to check how AWS API end point can call Lambda function that can be used to Create/Get User information from DynamoDB userTable.

Using NodeJs latest version with Typescript for creating Lambda function and creating handler in NodeJs in CommonJS.

Observer that the Lambda Handler is referring aws-sdk V3. Referring the aws client objects avoid aws-sdk to package in.zip and attach to lambda (Required for aws-sdk v2).

Note: NodeJs only allows import statement, when project is treated as ES Module.
Allows require when project is treated as CommonJS module. 
Lambda defaults to CommonJS so import will throw error as 'Cannot use import statement inside a module'


The `cdk.json` file tells the CDK Toolkit how to execute your app.

## Useful commands

* `npm run build`   compile typescript to js
* `npm run watch`   watch for changes and compile
* `npm run test`    perform the jest unit tests
* `npx cdk deploy`  deploy this stack to your default AWS account/region
* `npx cdk diff`    compare deployed stack with current state
* `npx cdk synth`   emits the synthesized CloudFormation template
