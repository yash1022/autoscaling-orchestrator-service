import client from "./awsconfig.js";



export const assignEC2Instance = async (userId,map,InstanceMap) => {



    const Instances = await getCurrentEC2Instances().Instances;

    for(const i of Instances)
    {
        //CHECK IF INSTANE ID IS TRUE

        if(InstanceMap.get(i.InstanceId))
        {
            continue;
        }
        else
        {
            InstanceMap.set(i.InstanceId,true);
            map.set(userId,i.InstanceId);

            return;
           
        }
    }
    
}

const getCurrentEC2Instances = async () =>{

    

    const input = {
        AutoScalingGroupName: process.env.AUTO_SCALING_GROUP_NAME
    }

    try
    {
        const command = new DescribePoliciesCommand(input);
        const res = await client.send(command);
        const current_instances = res.AutoScalingInstances.length;

        return {
            current_instances: current_instances,
            Instances: res.AutoScalingInstances
        };
    }

    catch(e)
    {
        res.status(500).json({message:"Error fetching current EC2 instances", error:e.message});
    }
}

export const checkAndConfigure = async (res,map) =>{

    const current_instances = await getCurrentEC2Instances().current_instances;
    

    const users = map.size;

    if(users>=current_instances)
    {
        const desired_capacity = users+2;

        const input = {
            AutoScalingGroupName: process.env.AUTO_SCALING_GROUP_NAME,
            DesiredCapacity: desired_capacity
        }

        try
        {
            const command = new UpdateAutoScalingGroupCommand(input);
            await client.send(command);
            console.log(`Updated desired capacity to ${desired_capacity}`);
        }
        catch(e)
        {
            return res.status(500).json({message:"Error updating desired capacity", error:e.message});
        }
    }

    

}
