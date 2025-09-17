using Microsoft.AspNetCore.Mvc;
using System.IO;

[ApiController]
[Route("api/images")]
public class ImagesController : ControllerBase
{
    private readonly IWebHostEnvironment _env;
    private readonly string _imagesPath;

    public ImagesController(IWebHostEnvironment env)
    {
        _env = env ?? throw new ArgumentNullException(nameof(env));

        var webRoot = _env.WebRootPath ?? Path.Combine(Directory.GetCurrentDirectory(), "wwwroot");
        _imagesPath = Path.Combine(webRoot, "images");

        if (!Directory.Exists(_imagesPath)) Directory.CreateDirectory(_imagesPath);
    }


    // GET: api/images - List all image URLs
    [HttpGet]
    public IActionResult GetImages()
    {
        var images = Directory.GetFiles(_imagesPath)
            .Select(file => $"{Request.Scheme}://{Request.Host}/images/{Path.GetFileName(file)}")
            .ToList();
        return Ok(images);
    }

    // POST: api/images - Upload image
    [HttpPost("upload")]
    public async Task<IActionResult> UploadImage(IFormFile file)
    {
        if (file == null || file.Length == 0) return BadRequest("No file uploaded.");

        var fileName = Guid.NewGuid().ToString() + Path.GetExtension(file.FileName);
        var filePath = Path.Combine(_imagesPath, fileName);

        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await file.CopyToAsync(stream);
        }

        var url = $"{Request.Scheme}://{Request.Host}/images/{fileName}";
        return Ok(new { Url = url });
    }

    // DELETE: api/images/{fileName} - Delete image
    [HttpDelete("{fileName}")]
    public IActionResult DeleteImage(string fileName)
    {
        var filePath = Path.Combine(_imagesPath, fileName);
        if (!System.IO.File.Exists(filePath)) return NotFound("Image not found.");

        System.IO.File.Delete(filePath);
        return NoContent();
    }
}