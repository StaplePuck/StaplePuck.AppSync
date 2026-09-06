using Amazon.Lambda.Core;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace StaplePuck.AppSync.UpdateFantasyTeamLineup
{
    public class LambdaEntryPoint
    {
        public async Task HandleEvent(UpdateRequest input, ILambdaContext context)
        {
            await Task.CompletedTask;

            // first get all lineups for the league
            // check to see if current lineup matches other lineups mark as not valid

            // otherwise do the following
            // delete not found
            // add new. just assume all stats are 0
            // double check to see if team matches league rules

            // update fantasy team state valid state 
        }
    }
}
