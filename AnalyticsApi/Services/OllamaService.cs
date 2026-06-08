namespace AnalyticsApi.Services;

public class OllamaService
{
    private readonly HttpClient _http;

    public OllamaService(HttpClient http)
    {
        _http = http;
    }

    public async Task<string> GenerateSql(string question)
    {
        var schema = """
            Tables:
            - products (id, name, category, price, stock)
            - sales (id, product_id, quantity, total_amount, sale_date, branch)
            """;

        var prompt = $"""
            You are a SQL expert. Convert the question to a PostgreSQL query.
            Return ONLY the SQL query, no explanation, no markdown.
            
            Schema:
            {schema}
            
            Question: {question}
            
            SQL:
            """;

        var body = new
        {
            model = "phi3.5",
            prompt = prompt,
            stream = false
        };

        var response = await _http.PostAsJsonAsync("http://localhost:11434/api/generate", body);
        var result = await response.Content.ReadFromJsonAsync<OllamaResponse>();
        return result?.Response?.Trim() ?? string.Empty;
    }
}

public class OllamaResponse
{
    public string Response { get; set; } = string.Empty;
}