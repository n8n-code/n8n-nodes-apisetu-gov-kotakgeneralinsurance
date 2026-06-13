import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovKotakgeneralinsuranceApi implements ICredentialType {
        name = 'N8nDevApisetuGovKotakgeneralinsuranceApi';

        displayName = 'Apisetu Gov Kotakgeneralinsurance API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovKotakgeneralinsurance/apisetu-gov-kotakgeneralinsurance.svg', dark: 'file:../nodes/ApisetuGovKotakgeneralinsurance/apisetu-gov-kotakgeneralinsurance.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/kotakgeneralinsurance/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/kotakgeneralinsurance/v3',
                        description: 'The base URL of your Apisetu Gov Kotakgeneralinsurance API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
