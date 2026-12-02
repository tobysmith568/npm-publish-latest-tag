const assert = require("node:assert/strict");
const { getLatestTag, PackageJsonError } = require("npm-publish-latest-tag");

const run = async () => {
  const latestTag = await getLatestTag("../higher-patch-version-than-v1/package.json");
  assert.equal(latestTag, "latest-1");
  const missingPackageTag = await getLatestTag("../does-not-exist/package.json");
  assert.equal(missingPackageTag, "latest");

  const invalidPathLookup = getLatestTag("../invalid-path/package.json");
  await assert.rejects(invalidPathLookup, PackageJsonError);

  console.log(`require works on Node ${process.versions.node}`);
};

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
