import { CfnBucket, Bucket } from 'aws-cdk-lib/aws-s3';
import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import * as lambda from 'aws-cdk-lib/aws-lambda';

import * as apigw from 'aws-cdk-lib/aws-apigateway';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';

// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class MyCdkDemoAppStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    //add dynamoDB table here
    const table = new dynamodb.Table(this,'people',{
      partitionKey:{name:'name',type:dynamodb.AttributeType.STRING},
      tableName:'usersTable',
    });


   const greetLambda = new lambda.Function(this,'greetLambda',{
    runtime:lambda.Runtime.NODEJS_LATEST,
    code:lambda.Code.fromAsset('lambda'),
    handler:'hello.handler'
   });

   //api gateway
   const api = new apigw.RestApi(this,'helloApi');

   //greetLambda integration
   const apiGreetInt = new apigw.LambdaIntegration(greetLambda);
   const apiHello = api.root.addResource('hello');
   apiHello.addMethod('Get',apiGreetInt);

   //user input lambda
   const createLambda = new lambda.Function(this,'CreateHandler',{
    runtime:lambda.Runtime.NODEJS_LATEST,
    code:lambda.Code.fromAsset('lambda'),
    environment:{'TABLE_NAME':'usersTable'},
    handler:'createUser.handler'
   });

   //user input lambda integration
   const apiCreateIntg = new apigw.LambdaIntegration(createLambda);
   const apiCreate = api.root.addResource('create');
   apiCreate.addMethod('POST',apiCreateIntg);


   //user read lambda
   const readLambda = new lambda.Function(this,'readLambda',{
    runtime:lambda.Runtime.NODEJS_LATEST,
    code:lambda.Code.fromAsset('lambda'),
    environment:{'TABLE_NAME':'usersTable'},
    handler:'readUser.handler'
   });

   //user read lambda integration
   const readApiInteg = new apigw.LambdaIntegration(readLambda);
   const readApi = api.root.addResource('read');
   readApi.addMethod('GET',readApiInteg);

   //---add table permissions to lambda
   table.grantReadData(readLambda);
   table.grantReadWriteData(createLambda);
   

  }
}
