namespace AnalyticsApi.Models;

public class QueryResult
{
    public string SqlQuery { get; set; } = string.Empty;
    public List<Dictionary<string, object?>> Data { get; set; } = new();
    public string Error { get; set; } = string.Empty;
}