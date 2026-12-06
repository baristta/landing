@extends('errors::minimal')

@section('code', (string) $exception->getStatusCode())
@section('title', 'Error del servidor')
@section('message', 'Vuelve a intentarlo en unos minutos.')
