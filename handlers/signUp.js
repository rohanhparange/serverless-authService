//import the required AWS cognito SDK Classes
//CognitoIdentityProviderClient:used to communicate with cognito
//SignUpCommand: used to send signup request to cognito to create new user
const {CognitoIdentityProviderClient,SignUpCommand} = require('@aws-sdk/client-cognito-identity-provider');

const client = new CognitoIdentityProviderClient({region:'ap-south-1'});

//specify the cognito app client id
// the app client id tells cognito which app is making the request

const CLIENT_ID = '1c759fndocv4m448phc754m4uf';

//define lamda function to signup requests

exports.signUp = async(event)=>{
    try {
        
        const {email, fullName, password} = JSON.parse(event.body);

        //Prepare parameter required by Cognito's SignUpCommand

        const params = {
            ClientId: CLIENT_ID,
            Username:email,
            Password: password,
            UserAttributes:[
                {Name: 'email',Value:email},
                {Name: 'name',Value:fullName}
            ]
        }

        const command = new SignUpCommand(params);
        await client.send(command);

        return {
            statusCode:200,
            body: JSON.stringify({
                message:"User Successfully signed up !"
            })
        }
    } catch (error) {
        return {
            statusCode:500,
            body: JSON.stringify({
                error:"Unexpected error!",
                error:error.message
            })
        }
    }
}