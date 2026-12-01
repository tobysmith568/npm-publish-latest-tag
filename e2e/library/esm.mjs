import assert from "node:assert/strict";
import { getLatestTag, NpmPublishLatestTagError, PackageJsonError } from "npm-publish-latest-tag";

const latestTag = await getLatestTag("../higher-patch-version-than-v1/package.json");
assert.equal(latestTag, "latest-1");
const latestTag2 = await getLatestTag("../higher-patch-version/package.json");
assert.equal(latestTag2, "latest");
const latestTag3 = await getLatestTag("../does-not-exist/package.json");
assert.equal(latestTag3, "latest");

const latestTag4 = getLatestTag("../invalid-path/package.json");
await assert.rejects(latestTag4, PackageJsonError);
const latestTag5 = getLatestTag("../invalid-path/package.json");
await assert.rejects(latestTag5, NpmPublishLatestTagError);

console.log(`import works on Node ${process.versions.node}`);
