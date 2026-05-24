using Microsoft.AspNetCore.Http.HttpResults;

public static class PagesApi
{
    public static IEndpointRouteBuilder MapPagesApi(this IEndpointRouteBuilder app)
    {
        Page[] pages =
        [
            new(1, "home", "Home", "/", true),
            new(2, "products", "Products", "/products", true),
            new(3, "about", "About", "/about", true)
        ];

        var group = app.MapGroup("/pages").WithTags("Pages");

        group.MapGet("/", () => pages)
            .WithName("GetPages");

        group.MapGet("/{id}", Results<Ok<Page>, NotFound> (int id) =>
                pages.FirstOrDefault(page => page.Id == id) is { } page
                    ? TypedResults.Ok(page)
                    : TypedResults.NotFound())
            .WithName("GetPageById");

        return app;
    }
}

public record Page(int Id, string Slug, string Title, string Route, bool IsPublished);
