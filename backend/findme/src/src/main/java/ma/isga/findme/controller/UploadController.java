package ma.isga.findme.controller;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import javax.imageio.ImageIO;
import javax.imageio.ImageReader;
import javax.imageio.stream.ImageInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.nio.file.*;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/uploads")
public class UploadController {

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> upload(@RequestParam("file") MultipartFile file) throws IOException {
        String name = UUID.randomUUID() + extension(file);
        Path folder = Path.of("uploads");
        Files.createDirectories(folder);
        try (InputStream in = file.getInputStream()) {
            Files.copy(in, folder.resolve(name));
        }
        String url = ServletUriComponentsBuilder.fromCurrentContextPath()
                .path("/uploads/").path(name).toUriString();
        return Map.of("photoUrl", url);
    }

    private String extension(MultipartFile file) throws IOException {
        try (ImageInputStream in = ImageIO.createImageInputStream(file.getInputStream())) {
            var readers = ImageIO.getImageReaders(in);
            if (readers.hasNext()) {
                ImageReader reader = readers.next();
                String format = reader.getFormatName().toLowerCase();
                if (format.equals("jpeg")) return ".jpg";
                if (format.equals("png")) return ".png";
            }
        }
        throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Image JPG ou PNG obligatoire");
    }
}