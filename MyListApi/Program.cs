using MyListApi.Models;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
    {
        policy.WithOrigins("http://localhost:5500",
        "https://task-crud-1-frontend.onrender.com/"
        )
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});
var app = builder.Build();

app.UseCors("AllowFrontend");

var items = new List<Item>
{
    new Item { Id = 1, Name = "LEARN HTML" },
    new Item { Id = 2, Name = "LEARN CSS" },
    new Item { Id = 3, Name = "LEARN JS" }
};

app.MapGet("/items", () => items);

// POST 
app.MapPost("/items", (Item newItem) =>
{
    if (string.IsNullOrWhiteSpace(newItem.Name))
    {
        return Results.BadRequest("Item name cannot be empty.");
    }
    newItem.Id = items.Count + 1;
    if (items.Any(i => i.Name.Equals(
    newItem.Name.Trim(),
    StringComparison.OrdinalIgnoreCase)))
    {
        return Results.Conflict("Item already exists.");
    }
    items.Add(newItem);
    return Results.Created($"/items/{newItem.Id}", newItem);

    
});

//update using put

app.MapPut("/items/{id:int}", (int id, Item updateItem) =>
{
    var item = items.FirstOrDefault(i => i.Id == id);
    if (item == null)
    {
        return Results.NotFound("Item not found.");
    }
    if (string.IsNullOrWhiteSpace(updateItem.Name))
    {
        return Results.BadRequest("Item name cannot be empty.");
    }
    item.Name = updateItem.Name;
    return Results.Ok(item);
});

//delete by id
app.MapDelete("/items/{id:int}", (int id) =>
{
    var itemToDelete = items.FirstOrDefault(i => i.Id == id);
    if (itemToDelete == null)
    {
        return Results.NotFound("Item not found.");
    }
    items.Remove(itemToDelete);
    return Results.Ok(itemToDelete);
});

app.Run();
