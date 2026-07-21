package com.binasra.codereview.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CreateReviewRequest {

    /*
     * @NotBlank
     * private String title;
     * 
     * @NotBlank
     * private String codeSnippet;
     * 
     * @NotBlank
     * private String language;
     * 
     */

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Code snippet is required")
    private String codeSnippet;

    @NotBlank(message = "Language is required")
    private String language;

    private String description;
}
