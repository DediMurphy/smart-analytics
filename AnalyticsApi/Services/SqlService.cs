using Npgsql;

namespace AnalyticsApi.Services;

public class SqlService
{
    private readonly string _connectionString;

    public SqlService(IConfiguration config)
    {
        _connectionString = config.GetConnectionString("DefaultConnection")!;
    }

    public async Task<List<Dictionary<string, object?>>> ExecuteQuery(string sql)
    {
        var results = new List<Dictionary<string, object?>>();

        // Security: hanya allow SELECT
        if (!sql.TrimStart().StartsWith("SELECT", StringComparison.OrdinalIgnoreCase))
            throw new Exception("Only SELECT queries are allowed.");

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync();

        await using var cmd = new NpgsqlCommand(sql, conn);
        await using var reader = await cmd.ExecuteReaderAsync();

        while (await reader.ReadAsync())
        {
            var row = new Dictionary<string, object?>();
            for (int i = 0; i < reader.FieldCount; i++)
                row[reader.GetName(i)] = reader.IsDBNull(i) ? null : reader.GetValue(i);
            results.Add(row);
        }

        return results;
    }
}