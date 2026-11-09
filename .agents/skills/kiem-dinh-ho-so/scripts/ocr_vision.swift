import Vision
import AppKit
import Foundation

// Script OCR siêu tốc và chính xác nhận diện tiếng Việt bằng Apple Vision Framework native trên macOS
guard CommandLine.arguments.count > 1 else {
    print("Usage: swift ocr_vision.swift <image_path>")
    exit(1)
}

let imagePath = CommandLine.arguments[1]
let url = URL(fileURLWithPath: imagePath)

guard let image = NSImage(contentsOf: url),
      let cgImage = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else {
    print("Error: Không thể tải hình ảnh từ: \(imagePath)")
    exit(1)
}

let request = VNRecognizeTextRequest { (request, error) in
    guard let observations = request.results as? [VNRecognizedTextObservation] else { return }
    for o in observations {
        if let top = o.topCandidates(1).first {
            print(top.string)
        }
    }
}

request.recognitionLanguages = ["vi-VN", "en-US"]
request.recognitionLevel = .accurate
request.usesLanguageCorrection = true

let handler = VNImageRequestHandler(cgImage: cgImage, options: [:])
do {
    try handler.perform([request])
} catch {
    print("OCR Error: \(error.localizedDescription)")
}
