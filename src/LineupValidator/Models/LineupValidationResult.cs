using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Text;

namespace LineupValidator.Models
{
    public class LineupValidationResult
    {
        public bool Success { get; set; }
        public string? Error { get; set; }

        public static LineupValidationResult Ok() => new() { Success = true };
        public static LineupValidationResult Fail(string error) => new() { Success = false, Error = error };
    }
}
