using LineupValidator.Domain;
using LineupValidator.Models;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace LineupValidator.Services
{
    internal class LineupValidationService
    {
        private readonly DynamoService _ddb;

        public LineupValidationService(DynamoService dynamo)
        {
            _ddb = dynamo;
        }

        public async Task<LineupValidationResult> ValidateAsync(LineupRequest request)
        {
            var rules = await _ddb.GetLeagueRulesAsync(request.LeagueId);

            if (await _ddb.IsDuplicateLineupAsync(request.FantasyTeamId, request.LeagueId, request.Players))
                return LineupValidationResult.Fail("Duplicate lineup detected.");

            if (!PositionRulesChecker.Validate(request.Players, rules))
                return LineupValidationResult.Fail("Position requirements not met.");

            if (!TeamRulesChecker.Validate(request.Players, rules))
                return LineupValidationResult.Fail("Too many players from the same team.");

            if (!EligibilityChecker.Validate(request.Players))
                return LineupValidationResult.Fail("One or more players are not eligible.");

            await _ddb.SaveLineupAsync(request.FantasyTeamId, request.LeagueId, request.Players);

            return LineupValidationResult.Ok();
        }
    }
}
