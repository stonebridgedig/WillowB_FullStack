public static class IdentityApi
{
    public static IEndpointRouteBuilder MapIdentityApi(this IEndpointRouteBuilder app)
    {
        var group = app.MapGroup("/identity").WithTags("Identity");

        group.MapPost("/login", (LoginRequest request) =>
                TypedResults.Ok(new AuthResponse(
                    "demo-token",
                    new IdentityProfile(1, request.Email, "Demo User"))))
            .WithName("Login");

        group.MapPost("/register", (RegisterRequest request) =>
                TypedResults.Ok(new RegisteredUser(1, request.Email, request.FullName)))
            .WithName("Register");

        group.MapGet("/me", () =>
                TypedResults.Ok(new IdentityProfile(1, "demo@willowb.local", "Demo User")))
            .WithName("GetCurrentUser");

        return app;
    }
}

public record LoginRequest(string Email, string Password);

public record RegisterRequest(string Email, string Password, string FullName);

public record AuthResponse(string Token, IdentityProfile User);

public record RegisteredUser(int Id, string Email, string FullName);

public record IdentityProfile(int Id, string Email, string FullName);
