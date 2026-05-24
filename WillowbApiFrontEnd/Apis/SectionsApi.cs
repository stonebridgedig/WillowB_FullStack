using Microsoft.AspNetCore.Http.HttpResults;

public static class SectionsApi
{
    public static IEndpointRouteBuilder MapSectionsApi(this IEndpointRouteBuilder app)
    {
        Section[] sections =
        [
            new(1, "Living Room", "Furniture and decor for living spaces"),
            new(2, "Bedroom", "Beds, storage, and bedroom accessories"),
            new(3, "Office", "Workspace furniture and essentials")
        ];

        var group = app.MapGroup("/sections").WithTags("Sections");

        group.MapGet("/", () => sections)
            .WithName("GetSections");

        group.MapGet("/{id}", Results<Ok<Section>, NotFound> (int id) =>
                sections.FirstOrDefault(section => section.Id == id) is { } section
                    ? TypedResults.Ok(section)
                    : TypedResults.NotFound())
            .WithName("GetSectionById");

        return app;
    }
}

public record Section(int Id, string Name, string Description);
