//import the required AWS cognito SDK Classes
//CognitoIdentityProviderClient:used to communicate with cognito
//SignUpCommand: used to send signup request to cognito to create new user
const {CognitoIdentityProviderClient,ConfirmSignUpCommand} = require('@aws-sdk/client-cognito-identity-provider');

const client = new CognitoIdentityProviderClient({region:'ap-south-1'});

//specify the cognito app client id
// the app client id tells cognito which app is making the request

const CLIENT_ID = '1c759fndocv4m448phc754m4uf';

//define lamda function to confirm signup requests

exports.ConfirmSignUp = async(event)=>{
    try {
        const {email,confirmationCode} = JSON.parse(event.body);

        const params = {
            ClientId : CLIENT_ID,
            Username: email,
            ConfirmationCode: confirmationCode
        }

        const command = new ConfirmSignUpCommand(params);
        await client.send(command)

        return {
            statusCode: 200,
            body: JSON.stringify({
                message:"User Verify Successfully."
            })
        }

    } catch (error) {
        return {
            statusCode:500,
            body:JSON.stringify({
                error:"Something went wrong.",
                message: error.message
            })
        }
    }
} 
