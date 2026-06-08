using AnalyticsApi.Models;
using AnalyticsApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace AnalyticsApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class QueryController : ControllerBase
{
    private readonly OllamaService _ollama;
    private readonly SqlService _sql;

    public QueryController(OllamaService ollama, SqlService sql)
    {
        _ollama = ollama;
        _sql = sql;
    }

    [HttpPost]
    public async Task<IActionResult> Query([FromBody] QueryRequest request)
    {
        try
        {
            // 1. AI generate SQL dari pertanyaan user
            var sqlQuery = await _ollama.GenerateSql(request.Question);

            // 2. Execute query ke database
            var data = await _sql.ExecuteQuery(sqlQuery);

            return Ok(new QueryResult
            {
                SqlQuery = sqlQuery,
                Data = data
            });
        }
        catch (Exception ex)
        {
            return BadRequest(new QueryResult { Error = ex.Message });
        }
    }
}