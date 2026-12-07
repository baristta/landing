<?php

namespace App\Http\Controllers;

use App\Http\PublicPageUrls;
use Illuminate\Http\Request;
use Spatie\Sitemap\Sitemap;

class SitemapController extends Controller
{
    public function __invoke(Request $request): Sitemap
    {
        $sitemap = Sitemap::create();
        foreach (['home', 'honorary-dedication'] as $route) {
            $sitemap->add(array_values(PublicPageUrls::translations($route, $request->attributes->get('localization')['default'])));
        }

        return $sitemap;
    }
}
