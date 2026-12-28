<?php

return [
    // Public click-to-call destination. Supply international digits without "+".
    'phone' => preg_replace('/[^0-9]/', '', (string) env('KTYRA_PHONE', '2349077797626')),
];
