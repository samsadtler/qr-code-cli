#!/usr/bin/env bun
import { parseArgs } from "util";
import QRCode from "qrcode";

const { values } = parseArgs({ 
    args: Bun.argv,
    options: {
        text: {
            type: "string",
            required: true,
            short: "t",
        },
        help: {
            type: "boolean",
            required: false,
            short: "h",
        },
        path: {
            type: "string",
            default: `qr-code.png`,
            short: "p"
        },
        format: {
            type: "string",
            default: "png",
            short: "f"
        },
        // QR Code options
        version: {
            type: "string",
            short: "v"
        },
        errorCorrectionLevel: {
            type: "string",
            default: "M",
            short: "e"
        },
        maskPattern: {
            type: "string",
            short: "k"
        },
        // Renderer options
        margin: {
            type: "string",
            default: "4",
            short: "m"
        },
        scale: {
            type: "string",
            default: "4",
            short: "s"
        },
        width: {
            type: "string",
            short: "w"
        },
        colorDark: {
            type: "string",
            default: "#000000ff",
            short: "d"
        },
        colorLight: {
            type: "string",
            default: "#ffffffff",
            short: "l"
        }
    },
    allowPositionals: true,
});

if (values?.help) {
  console.log(`
        Command line QR Code generator

        Usage:
        qrc [options] <url>

        Required arguments:
        --text, -t <string>        Input text to encode

        Options:
        --path, -p <string>            Output file path (default: qrcode.png)
        --version, -v <number>   QR Code version (1–40). If not specified the more suitable value will be calculated
        --errorCorrection, -e <number>
                                Error correction level: low, medium, quartile, high or L, M, Q, H (default: M)
        --mask, -k <number>  Mask pattern for the symbol (0–7). If not specified the more suitable value will be calculated
        --margin, -m <number>    Quiet zone width in modules (default: 4)
        --scale, -s <number>     Scale factor (1 = 1px per module) (default: 4)
        --width, -w <number>     Force a specific width for the output image (takes precedence over scale)
        --colorDark, -d <string>  Color of dark module, hex RGBA (e.g. #000000ff; default: #000000ff)
        --colorLight, -l <string> Color of light module, hex RGBA (e.g. #ffffffff; default: #ffffffff)
        --help, -h               Show this message

        Examples:
        qrc -t "https://example.com"
        qrc --scale 8 --colorDark '#0057b8ff' --colorLight '#ffffffff' "hello world"

        For more information, see: https://github.com/soldair/node-qrcode
  `);

  process.exit(0);
}

if (values?.text) {
    try {
        const qrOptions: Record<string, unknown> = {
            errorCorrectionLevel: values.errorCorrectionLevel,
            margin: values.margin,
            scale: parseInt(values.scale, 10),
            color: {
                dark: values.colorDark,
                light: values.colorLight,
            },
        };
        if (values.version != null) qrOptions.version = parseInt(values.version, 10);
        if (values.maskPattern != null) qrOptions.maskPattern = parseInt(values.maskPattern, 10);
        if (values.width != null) qrOptions.width = parseInt(values.width, 10);

        await QRCode.toFile(values.path, values.text.toString(), qrOptions);

        process.exit(0);
    } catch (error) {
      console.error("Error generating QR code: ", error);
      process.exit(1);
    }
  }
