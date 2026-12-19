<?php

use App\Models\User;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

beforeEach(function () {
    // A throwaway route so the shared props can be checked before any real
    // page is converted. It sits in the `web` group like every app route.
    Route::middleware('web')->get('/__inertia-smoke', fn () => Inertia::render('Smoke'));
});

function inertiaGet($test, string $uri)
{
    return $test->get($uri, [
        'X-Inertia' => 'true',
        'X-Inertia-Version' => (string) app(\App\Http\Middleware\HandleInertiaRequests::class)->version(request()),
        'X-Requested-With' => 'XMLHttpRequest',
    ]);
}

test('guests get null auth user and empty flash', function () {
    $response = inertiaGet($this, '/__inertia-smoke');

    $response->assertOk()
        ->assertJsonPath('component', 'Smoke')
        ->assertJsonPath('props.name', 'Filmstack')
        ->assertJsonPath('props.auth.user', null)
        ->assertJsonPath('props.flash.success', null);
});

test('signed-in user is shared with avatar fallback and admin flag', function () {
    $user = User::factory()->create(['image' => null, 'is_admin' => true]);

    inertiaGet($this->actingAs($user), '/__inertia-smoke')
        ->assertOk()
        ->assertJsonPath('props.auth.user.id', $user->id)
        ->assertJsonPath('props.auth.user.is_admin', true)
        ->assertJsonPath('props.auth.user.avatar_url', asset('images/person-placeholder.png'))
        ->assertJsonMissingPath('props.auth.user.email');
});

test('session flash messages are shared', function () {
    inertiaGet($this->withSession(['success' => 'Saved', 'status' => 'profile-updated']), '/__inertia-smoke')
        ->assertJsonPath('props.flash.success', 'Saved')
        ->assertJsonPath('props.flash.status', 'profile-updated');
});

test('first visit renders the inertia root view', function () {
    // withoutVite: the Smoke page only exists for this test, not in the manifest.
    $this->withoutVite()->get('/__inertia-smoke')
        ->assertOk()
        ->assertViewIs('app');
});
