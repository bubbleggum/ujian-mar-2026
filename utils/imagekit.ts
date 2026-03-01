import { envOrThrow } from "@dudasaus/env-or-throw";
import Imagekit from "imagekit";

export const imagekit = new Imagekit({
	privateKey: envOrThrow("IMAGEKIT_PRIVATE_KEY"),
	publicKey: envOrThrow("IMAGEKIT_PUBLIC_KEY"),
	urlEndpoint: envOrThrow("IMAGEKIT_URL_ENDPOINT"),
});

export const projectFolder = envOrThrow("IMAGEKIT_PROJECT_FOLDER");
