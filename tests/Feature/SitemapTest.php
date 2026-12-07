<?php

test('the sitemap lists both public pages as absolute URLs', function () {
    $response = $this->get('/sitemap.xml');

    $response->assertOk()->assertHeader('Content-Type', 'text/xml; charset=UTF-8');

    $xml = simplexml_load_string($response->getContent());
    $xml->registerXPathNamespace('sm', 'http://www.sitemaps.org/schemas/sitemap/0.9');

    expect(array_map('strval', $xml->xpath('/sm:urlset/sm:url/sm:loc')))
        ->toEqualCanonicalizing([route('home'), route('honorary-dedication'), url('/es'), url('/es/honorary-dedication')]);
});
