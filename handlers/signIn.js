const { CognitoIndentityProviderClient, SignInCommand}= require('@aws-sdk/client-cognito-identity-provider');

const client = new CognitoIndentityProviderClient({region:'ap-south-1'});

const CLIENT_ID = '1c759fndocv4m448phc754m4uf';


// exports.si