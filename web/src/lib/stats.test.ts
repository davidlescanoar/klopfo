import assert from "node:assert/strict";
import { test } from "node:test";
import { visit } from "./stats.ts";

const page = {
  host: "klopfo.com",
  path: "/check",
  search: "",
  referrer: "",
  lang: "es",
  agent: "Firefox",
  country: "",
};

test("a visit says which page, in which language, on what kind of device and where it came from", () => {
  assert.deepEqual(visit("key", { ...page, referrer: "https://www.linkedin.com/feed/?user=123" }), {
    api_key: "key",
    event: "$pageview",
    distinct_id: "$posthog_cookieless",
    properties: {
      $cookieless_mode: true,
      $process_person_profile: false,
      $raw_user_agent: "Firefox",
      $device_type: "Desktop",
      $host: "klopfo.com",
      $pathname: "/check",
      $current_url: "https://klopfo.com/check",
      $referrer: "https://www.linkedin.com",
      $referring_domain: "www.linkedin.com",
      language: "es",
    },
  });
  assert.equal(visit("key", { ...page, agent: "iPhone Mobile" }).properties.$device_type, "Mobile");
});

test("of the address only the campaign is kept, never what someone typed", () => {
  const search = "?job=x&utm_source=linkedin&utm_campaign=post-1&q=secret";
  const { properties } = visit("key", { ...page, search });
  assert.equal(properties.utm_source, "linkedin");
  assert.equal(properties.utm_campaign, "post-1");
  assert.equal(properties.$current_url, "https://klopfo.com/check");
  assert.ok(!JSON.stringify(properties).includes("secret"));
});

test("the country is told by its code and its name, and left out when it is not known", () => {
  const { properties } = visit("key", { ...page, country: "UY" });
  assert.equal(properties.$geoip_country_code, "UY");
  assert.equal(properties.$geoip_country_name, "Uruguay");
  assert.ok(!("$geoip_country_code" in visit("key", page).properties));
});

test("moving inside the site, or no referrer, counts as a direct visit", () => {
  assert.equal(visit("key", { ...page, referrer: "https://klopfo.com/es" }).properties.$referring_domain, "$direct");
  assert.equal(visit("key", { ...page, referrer: "not an address" }).properties.$referrer, "$direct");
});

test("an action carries its name and its details", () => {
  const { event, properties } = visit("key", page, "answer", { job: "auenblick", answer: "no" });
  assert.equal(event, "answer");
  assert.equal(properties.job, "auenblick");
  assert.equal(properties.answer, "no");
});
