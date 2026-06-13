import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apIsDescription } from './resources/ap-is';

export class ApisetuGovKotakgeneralinsurance implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apisetu Gov Kotakgeneralinsurance',
                name: 'N8nDevApisetuGovKotakgeneralinsurance',
                icon: { light: 'file:./apisetu-gov-kotakgeneralinsurance.svg', dark: 'file:./apisetu-gov-kotakgeneralinsurance.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Kotak Mahindra General Insurance policies: Health, Car, Two Wheeler, Group, Home.',
                defaults: { name: 'Apisetu Gov Kotakgeneralinsurance' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApisetuGovKotakgeneralinsuranceApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "AP Is",
					"value": "AP Is",
					"description": ""
				}
			],
			"default": ""
		},
		...apIsDescription
                ],
        };
}
