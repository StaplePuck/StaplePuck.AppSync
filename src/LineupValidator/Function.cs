using Amazon.Lambda.Core;
using Amazon.Lambda.Serialization.SystemTextJson;
using LineupValidator.Models;
using LineupValidator.Services;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

[assembly: LambdaSerializer(typeof(DefaultLambdaJsonSerializer))]

namespace LineupValidator
{
    public class Function
    {
        private readonly LineupValidationService _service;

        public Function()
        {
            _service = new LineupValidationService(new DynamoService());
        }

        public async Task<LineupValidationResult> FunctionHandler(LineupRequest request, ILambdaContext context)
        {
            return await _service.ValidateAsync(request);
        }
    }
}
