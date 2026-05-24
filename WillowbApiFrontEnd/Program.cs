using Scalar.AspNetCore;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateSlimBuilder(args);

builder.Services.ConfigureHttpJsonOptions(options =>
{
    options.SerializerOptions.TypeInfoResolverChain.Insert(0, AppJsonSerializerContext.Default);
});

// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var app = builder.Build();

app.MapOpenApi();
app.MapScalarApiReference();

app.MapSectionsApi();
app.MapProductsApi();
app.MapIdentityApi();
app.MapPagesApi();
app.MapNavigationApi();

app.Run();

[JsonSerializable(typeof(Section[]))]
[JsonSerializable(typeof(Section))]
[JsonSerializable(typeof(Product[]))]
[JsonSerializable(typeof(Product))]
[JsonSerializable(typeof(LoginRequest))]
[JsonSerializable(typeof(RegisterRequest))]
[JsonSerializable(typeof(AuthResponse))]
[JsonSerializable(typeof(RegisteredUser))]
[JsonSerializable(typeof(IdentityProfile))]
[JsonSerializable(typeof(Page[]))]
[JsonSerializable(typeof(Page))]
[JsonSerializable(typeof(NavigationItem[]))]
[JsonSerializable(typeof(NavigationItem))]
internal partial class AppJsonSerializerContext : JsonSerializerContext
{

}
