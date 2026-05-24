using Microsoft.AspNetCore.Http.HttpResults;

public static class NavigationApi
{
    public static IEndpointRouteBuilder MapNavigationApi(this IEndpointRouteBuilder app)
    {
        NavigationItem[] items =
        [
            new(1, "Home", "/", 1),
            new(2, "Products", "/products", 2),
            new(3, "Sections", "/sections", 3),
            new(4, "Account", "/account", 4)
        ];

        var group = app.MapGroup("/navigation").WithTags("Navigation");

        group.MapGet("/", () => items)
            .WithName("GetNavigation");

        group.MapGet("/{id}", Results<Ok<NavigationItem>, NotFound> (int id) =>
                items.FirstOrDefault(item => item.Id == id) is { } item
                    ? TypedResults.Ok(item)
                    : TypedResults.NotFound())
            .WithName("GetNavigationItemById");

        return app;
    }
}

public record NavigationItem(int Id, string Label, string Url, int Order);
