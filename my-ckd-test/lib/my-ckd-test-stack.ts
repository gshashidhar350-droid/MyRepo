import { S3Bucket } from 'aws-cdk-lib/aws-kinesisfirehose';
import { S3 } from 'aws-cdk-lib/aws-ses-actions';
import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class MyCkdTestStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // The code that defines your stack goes here

    // example resource
    // const queue = new sqs.Queue(this, 'MyCkdTestQueue', {
    //   visibilityTimeout: cdk.Duration.seconds(300)
    // });
  
  }
}
