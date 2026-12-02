import assert from "node:assert/strict";
import { getLatestTag, NpmPublishLatestTagError, PackageJsonError } from "npm-publish-latest-tag";

const latestTag = await getLatestTag("../higher-patch-version-than-v1/package.json");
assert.equal(latestTag, "latest-1");
const higherPatchTag = await getLatestTag("../higher-patch-version/package.json");
assert.equal(higherPatchTag, "latest");
const missingPackageTag = await getLatestTag("../does-not-exist/package.json");
assert.equal(missingPackageTag, "latest");

const packageJsonErrorLookup = getLatestTag("../invalid-path/package.json");
await assert.rejects(packageJsonErrorLookup, PackageJsonError);
const baseErrorLookup = getLatestTag("../invalid-path/package.json");
await assert.rejects(baseErrorLookup, NpmPublishLatestTagError);

console.log(`import works on Node ${process.versions.node}`);
