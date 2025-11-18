/**
 * School Photo Configuration
 *
 * Manages photo paths for the photo ticker components on school pages.
 * Each school has multiple ticker rows with different sets of photos.
 */

export interface SchoolPhotoConfig {
  tickerRows: string[][]; // Array of photo arrays, one per ticker row
}

// Elementary School Photos
export const elementaryPhotos: SchoolPhotoConfig = {
  tickerRows: [
    // Ticker Row 1
    [
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-033.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-027.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-026.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-032.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-018.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-024.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-030.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-031.jpg",
    ],
    // Ticker Row 2
    [
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-025.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-019.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-021.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-035.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-009.jpg",
      "/Schools/Elementary/Calvary Website Photos Mar 2023/calvary-008.jpg",
    ],
  ],
};

// Junior High School Photos
export const jrHighPhotos: SchoolPhotoConfig = {
  tickerRows: [
    // Ticker Row 1
    [
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-036.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-037.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-050.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-045.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-053.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-042.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-056.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-043.jpg",
    ],
    // Ticker Row 2
    [
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-041.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-069.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-068.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-040.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-054.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-059.jpg",
      "/Schools/Junior High/Calvary Website Photos Mar 2023/calvary-065.jpg",
    ],
  ],
};

// High School Photos
export const highSchoolPhotos: SchoolPhotoConfig = {
  tickerRows: [
    // Ticker Row 1
    [
      "/Schools/High School/Calvary Photos Mar 2023 (11).jpg",
      "/Schools/High School/Calvary Photos Mar 2023 (10).jpg",
      "/Schools/High School/Calvary Photos Mar 2023.jpg",
      "/Schools/High School/Calvary Photos Mar 2023 (1).jpg",
      "/Schools/High School/Calvary Photos Mar 2023 (6).jpg",
      "/Schools/High School/Calvary Photos Mar 2023 (7).jpg",
      "/Schools/High School/Calvary Photos Mar 2023 (8).jpg",
    ],
    // Ticker Row 2
    [
      "/Schools/High School/Calvary Photos Mar 2023 (4).jpg",
      "/Schools/High School/Calvary Photos Mar 2023 (5).jpg",
      "/Schools/High School/Calvary Photos Mar 2023 (9).jpg",
      "/Schools/High School/Calvary Photos Mar 2023 (2).jpg",
      "/Schools/High School/events/High School Career Fair 3.jpg",
      "/Schools/High School/events/science_fair.jpg",
      "/Schools/High School/Calvary Photos Mar 2023 (13).jpg",
    ],
  ],
};

// Export all configurations
export const schoolPhotos = {
  elementary: elementaryPhotos,
  jrHigh: jrHighPhotos,
  highSchool: highSchoolPhotos,
} as const;
