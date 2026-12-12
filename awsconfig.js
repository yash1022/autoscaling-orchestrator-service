import { AutoScalingClient, DescribePoliciesCommand } from "@aws-sdk/client-auto-scaling";

const client = new AutoScalingClient({ region: "ap-south-1", credintials: { accessKeyId: process.env.AWS_ACCESS_KEY, secretAccessKey: process.env.AWS_SECRET_KEY } });


export default client;


