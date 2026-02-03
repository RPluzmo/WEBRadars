<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class FlightController extends Controller
{
    public function index()
    {
        return view('map');
    }

    public function getFlights()
    {
        try {
            $response = Http::get('https://opensky-network.org/api/states/all');

            if ($response->successful()) {
                $data = $response->json();
                
                if (!isset($data['states'])) {
                     return response()->json(['states' => []]);
                }

                $limitedStates = array_slice($data['states'], 0, 200);

                return response()->json([
                    'time' => $data['time'],
                    'states' => $limitedStates
                ]);
            }

            return response()->json(['error' => 'Neizdevās iegūt datus'], 500);

        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }
}