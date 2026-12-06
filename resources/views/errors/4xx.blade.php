@extends('errors::minimal')

@section('code', (string) $exception->getStatusCode())
@section('title', 'Solicitud no disponible')
@section('message', 'Revisa la dirección o vuelve al inicio.')
