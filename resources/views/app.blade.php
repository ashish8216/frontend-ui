 @php
 $seo = $page['props']['seo'] ?? [];
 $title = $seo['title'] ?? config('app.name');
 $description = $seo['description'] ?? '';
 $image = $seo['image'] ?? asset('logo.webp');
 $url = $seo['url'] ?? url()->current();
 $type = $seo['type'] ?? 'website';
 @endphp

 <!DOCTYPE html>
 <html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

 <head>
     <meta charset="utf-8">
     <meta http-equiv="X-UA-Compatible" content="IE=edge">
     <meta name="viewport" content="width=device-width, initial-scale=1">
     <meta name="csrf-token" content="{{ csrf_token() }}">

     {{-- Favicon --}}
     <link rel="icon" sizes="any" href="{{ asset('favicon.ico') }}">
     <link rel="icon" type="image/svg+xml" href="{{ asset('favicon.svg') }}">
     <link rel="apple-touch-icon" sizes="180x180" href="{{ asset('apple-touch-icon.png') }}">
     <link rel="icon" type="image/png" sizes="32x32" href="{{ asset('favicon-32x32.png') }}">
     <link rel="icon" type="image/png" sizes="16x16" href="{{ asset('favicon-16x16.png') }}">
     <link rel="manifest" href="{{ asset('site.webmanifest') }}">

     <x-inertia::head>
         <title>{{ $title }}</title>
         <link rel="canonical" href="{{ $url }}">

         {{-- SEO --}}
         <meta name="description" content="{{ $description }}">
         <meta name="keywords" content="{{ config('app.name') }}, {{ $title }}, {{ $description }}">
         <meta name="author" content="{{ config('app.name') }}">
         <meta name="robots" content="index, follow">

         {{-- Open Graph --}}
         <meta property="og:title" content="{{ $title }}">
         <meta property="og:description" content="{{ $description }}">
         <meta property="og:type" content="{{ $type }}">
         <meta property="og:url" content="{{ $url }}">
         <meta property="og:site_name" content="{{ config('app.name') }}">
         <meta property="og:locale" content="{{ app()->getLocale() }}">
         <meta property="og:image" content="{{ $image }}">
         <meta property="og:image:width" content="1200">
         <meta property="og:image:height" content="630">
         <meta property="og:image:alt" content="{{ config('app.name') }}">

         {{-- Twitter --}}
         <meta name="twitter:card" content="summary_large_image">
         <meta name="twitter:title" content="{{ $title }}">
         <meta name="twitter:description" content="{{ $description }}">
         <meta name="twitter:image" content="{{ $image }}">
     </x-inertia::head>

     @viteReactRefresh
     @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])

 </head>

 <body className="flex h-screen flex-col overflow-hidden">
     <x-inertia::app />
 </body>

 </html>