using Microsoft.AspNetCore.Http.HttpResults;

public static class ProductsApi
{
    public static IEndpointRouteBuilder MapProductsApi(this IEndpointRouteBuilder app)
    {
        Product[] products =
        [
            new(1, "Oak Coffee Table", 249.99m, 1),
            new(2, "Queen Bed Frame", 599.00m, 2),
            new(3, "Ergonomic Desk Chair", 329.50m, 3)
        ];

        var group = app.MapGroup("/products").WithTags("Products");

        group.MapGet("/", () => products)
            .WithName("GetProducts");

        group.MapGet("/{id}", Results<Ok<Product>, NotFound> (int id) =>
                products.FirstOrDefault(product => product.Id == id) is { } product
                    ? TypedResults.Ok(product)
                    : TypedResults.NotFound())
            .WithName("GetProductById");

        return app;
    }
}

public record Product(int Id, string Name, decimal Price, int SectionId);
